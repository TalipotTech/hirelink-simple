/**
 * HireLink Booking System - Main App Component
 * =============================================
 * 
 * This is the main component that contains:
 * - Booking list display
 * - Create booking form
 * - Update/Delete functionality
 * - Status management
 * 
 * REACT CONCEPTS DEMONSTRATED:
 * - useState: Managing component state
 * - useEffect: Side effects (fetching data)
 * - Event handling: Form submissions, button clicks
 * - Conditional rendering: Showing/hiding elements
 * - List rendering: Mapping over arrays
 */
import { useState, useEffect } from 'react'
import { bookingApi } from './services/api'

// ============================================================================
// STYLES (Inline CSS for simplicity - in production, use CSS files or Tailwind)
// ============================================================================
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  header: {
    background: 'linear-gradient(135deg, #1e3a5f 0%, #4a90a4 100%)',
    color: 'white',
    padding: '30px',
    borderRadius: '10px',
    marginBottom: '30px',
    textAlign: 'center',
  },
  title: {
    margin: 0,
    fontSize: '2rem',
  },
  subtitle: {
    opacity: 0.8,
    marginTop: '10px',
  },
  section: {
    background: 'white',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '15px',
    color: '#1e3a5f',
    borderBottom: '2px solid #1e3a5f',
    paddingBottom: '10px',
  },
  form: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: '500',
    marginBottom: '5px',
    color: '#555',
  },
  input: {
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    transition: 'border-color 0.2s',
  },
  select: {
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    backgroundColor: 'white',
  },
  textarea: {
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    minHeight: '80px',
    resize: 'vertical',
  },
  button: {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  primaryButton: {
    backgroundColor: '#1e3a5f',
    color: 'white',
  },
  successButton: {
    backgroundColor: '#28a745',
    color: 'white',
  },
  dangerButton: {
    backgroundColor: '#dc3545',
    color: 'white',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
  },
  th: {
    backgroundColor: '#1e3a5f',
    color: 'white',
    padding: '12px',
    textAlign: 'left',
    fontWeight: '500',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #eee',
  },
  badge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
  },
  badgePending: { backgroundColor: '#ffc107', color: '#000' },
  badgeConfirmed: { backgroundColor: '#17a2b8', color: '#fff' },
  badgeInProgress: { backgroundColor: '#6f42c1', color: '#fff' },
  badgeCompleted: { backgroundColor: '#28a745', color: '#fff' },
  badgeCancelled: { backgroundColor: '#dc3545', color: '#fff' },
  alert: {
    padding: '15px',
    borderRadius: '6px',
    marginBottom: '15px',
  },
  alertSuccess: {
    backgroundColor: '#d4edda',
    color: '#155724',
    border: '1px solid #c3e6cb',
  },
  alertError: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    border: '1px solid #f5c6cb',
  },
  actionButtons: {
    display: 'flex',
    gap: '5px',
  },
  smallButton: {
    padding: '6px 12px',
    fontSize: '12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
function App() {
  // ===========================================================================
  // STATE MANAGEMENT
  // ===========================================================================
  // useState returns [currentValue, setterFunction]
  
  const [bookings, setBookings] = useState([])          // List of all bookings
  const [loading, setLoading] = useState(true)          // Loading indicator
  const [message, setMessage] = useState(null)          // Success/error messages
  const [showForm, setShowForm] = useState(false)       // Toggle form visibility
  const [editingBooking, setEditingBooking] = useState(null)  // Booking being edited
  
  // Form data state
  const [formData, setFormData] = useState({
    customerId: '',
    providerId: '',
    serviceId: '',
    scheduledDate: '',
    scheduledTime: '',
    serviceAddress: '',
    pincode: '',
    description: '',
  })
  
  // ===========================================================================
  // FETCH BOOKINGS ON COMPONENT MOUNT
  // ===========================================================================
  // useEffect runs side effects in functional components
  // Empty dependency array [] means it runs once when component mounts
  
  useEffect(() => {
    fetchBookings()
  }, [])
  
  // ===========================================================================
  // API FUNCTIONS
  // ===========================================================================
  
  /**
   * Fetch all bookings from the API
   */
  const fetchBookings = async () => {
    try {
      setLoading(true)
      const response = await bookingApi.getAll()
      if (response.success) {
        setBookings(response.data)
      }
    } catch (error) {
      showMessage('Failed to fetch bookings: ' + (error.response?.data?.message || error.message), 'error')
    } finally {
      setLoading(false)
    }
  }
  
  /**
   * Create a new booking
   */
  const createBooking = async (e) => {
    e.preventDefault()  // Prevent form from refreshing the page
    
    try {
      const response = await bookingApi.create(formData)
      if (response.success) {
        showMessage('Booking created successfully!', 'success')
        resetForm()
        fetchBookings()  // Refresh the list
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message
      const errors = error.response?.data?.errors
      if (errors) {
        const errorList = Object.values(errors).join(', ')
        showMessage('Validation failed: ' + errorList, 'error')
      } else {
        showMessage('Failed to create booking: ' + errorMsg, 'error')
      }
    }
  }
  
  /**
   * Update an existing booking
   */
  const updateBooking = async (e) => {
    e.preventDefault()
    
    try {
      const response = await bookingApi.update(editingBooking.id, {
        scheduledDate: formData.scheduledDate,
        scheduledTime: formData.scheduledTime,
        serviceAddress: formData.serviceAddress,
        pincode: formData.pincode,
        description: formData.description,
      })
      if (response.success) {
        showMessage('Booking updated successfully!', 'success')
        resetForm()
        fetchBookings()
      }
    } catch (error) {
      showMessage('Failed to update booking: ' + (error.response?.data?.message || error.message), 'error')
    }
  }
  
  /**
   * Update booking status
   */
  const updateStatus = async (id, newStatus) => {
    try {
      const response = await bookingApi.updateStatus(id, newStatus)
      if (response.success) {
        showMessage(`Status updated to ${newStatus}`, 'success')
        fetchBookings()
      }
    } catch (error) {
      showMessage('Failed to update status: ' + (error.response?.data?.message || error.message), 'error')
    }
  }
  
  /**
   * Delete a booking
   */
  const deleteBooking = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) {
      return
    }
    
    try {
      const response = await bookingApi.delete(id)
      if (response.success) {
        showMessage('Booking deleted successfully!', 'success')
        fetchBookings()
      }
    } catch (error) {
      showMessage('Failed to delete booking: ' + (error.response?.data?.message || error.message), 'error')
    }
  }
  
  // ===========================================================================
  // HELPER FUNCTIONS
  // ===========================================================================
  
  /**
   * Show a message (auto-hides after 5 seconds)
   */
  const showMessage = (text, type) => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 5000)
  }
  
  /**
   * Reset form to initial state
   */
  const resetForm = () => {
    setFormData({
      customerId: '',
      providerId: '',
      serviceId: '',
      scheduledDate: '',
      scheduledTime: '',
      serviceAddress: '',
      pincode: '',
      description: '',
    })
    setEditingBooking(null)
    setShowForm(false)
  }
  
  /**
   * Start editing a booking
   */
  const startEdit = (booking) => {
    setEditingBooking(booking)
    setFormData({
      customerId: booking.customerId,
      providerId: booking.providerId,
      serviceId: booking.serviceId,
      scheduledDate: booking.scheduledDate,
      scheduledTime: booking.scheduledTime,
      serviceAddress: booking.serviceAddress,
      pincode: booking.pincode,
      description: booking.description || '',
    })
    setShowForm(true)
  }
  
  /**
   * Handle form input changes
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }
  
  /**
   * Get badge style based on status
   */
  const getStatusBadge = (status) => {
    const badgeStyles = {
      PENDING: styles.badgePending,
      CONFIRMED: styles.badgeConfirmed,
      IN_PROGRESS: styles.badgeInProgress,
      COMPLETED: styles.badgeCompleted,
      CANCELLED: styles.badgeCancelled,
    }
    return { ...styles.badge, ...badgeStyles[status] }
  }
  
  // ===========================================================================
  // RENDER
  // ===========================================================================
  
  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>🏠 HireLink Booking System</h1>
        <p style={styles.subtitle}>Manage service bookings - CRUD Operations Demo</p>
      </div>
      
      {/* Message Alert */}
      {message && (
        <div style={{
          ...styles.alert,
          ...(message.type === 'success' ? styles.alertSuccess : styles.alertError)
        }}>
          {message.text}
        </div>
      )}
      
      {/* Actions Section */}
      <div style={styles.section}>
        <button 
          style={{ ...styles.button, ...styles.primaryButton }}
          onClick={() => { resetForm(); setShowForm(!showForm) }}
        >
          {showForm ? '✕ Close Form' : '+ Create New Booking'}
        </button>
        <button 
          style={{ ...styles.button, marginLeft: '10px', backgroundColor: '#6c757d', color: 'white' }}
          onClick={fetchBookings}
        >
          ↻ Refresh List
        </button>
      </div>
      
      {/* Create/Edit Form */}
      {showForm && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            {editingBooking ? '✏️ Edit Booking' : '📝 Create New Booking'}
          </h2>
          <form onSubmit={editingBooking ? updateBooking : createBooking} style={styles.form}>
            {!editingBooking && (
              <>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Customer ID *</label>
                  <input
                    type="number"
                    name="customerId"
                    value={formData.customerId}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="e.g., 1"
                    required
                  />
                  <small style={{color: '#666', marginTop: '4px'}}>Use 1, 2, or 3 for sample customers</small>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Provider ID *</label>
                  <input
                    type="number"
                    name="providerId"
                    value={formData.providerId}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="e.g., 4"
                    required
                  />
                  <small style={{color: '#666', marginTop: '4px'}}>Use 4, 5, or 6 for sample providers</small>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Service ID *</label>
                  <input
                    type="number"
                    name="serviceId"
                    value={formData.serviceId}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="e.g., 1"
                    required
                  />
                  <small style={{color: '#666', marginTop: '4px'}}>Use 1-6 for sample services</small>
                </div>
              </>
            )}
            <div style={styles.formGroup}>
              <label style={styles.label}>Scheduled Date *</label>
              <input
                type="date"
                name="scheduledDate"
                value={formData.scheduledDate}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Scheduled Time *</label>
              <input
                type="time"
                name="scheduledTime"
                value={formData.scheduledTime}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Pincode *</label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                style={styles.input}
                placeholder="e.g., 600001"
                pattern="[0-9]{6}"
                required
              />
            </div>
            <div style={{ ...styles.formGroup, gridColumn: '1 / -1' }}>
              <label style={styles.label}>Service Address *</label>
              <input
                type="text"
                name="serviceAddress"
                value={formData.serviceAddress}
                onChange={handleInputChange}
                style={styles.input}
                placeholder="Full address where service is needed"
                required
              />
            </div>
            <div style={{ ...styles.formGroup, gridColumn: '1 / -1' }}>
              <label style={styles.label}>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                style={styles.textarea}
                placeholder="Describe the issue or requirement..."
              />
            </div>
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ ...styles.button, ...styles.successButton }}>
                {editingBooking ? '💾 Update Booking' : '✓ Create Booking'}
              </button>
              <button 
                type="button" 
                onClick={resetForm}
                style={{ ...styles.button, backgroundColor: '#6c757d', color: 'white' }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      {/* Bookings List */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>📋 Bookings List ({bookings.length})</h2>
        
        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings found. Create one using the form above!</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Booking #</th>
                  <th style={styles.th}>Customer</th>
                  <th style={styles.th}>Service</th>
                  <th style={styles.th}>Date & Time</th>
                  <th style={styles.th}>Amount</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id}>
                    <td style={styles.td}>
                      <strong>{booking.bookingNumber}</strong>
                    </td>
                    <td style={styles.td}>
                      {booking.customerName}<br/>
                      <small style={{color: '#666'}}>{booking.customerPhone}</small>
                    </td>
                    <td style={styles.td}>
                      {booking.serviceName}<br/>
                      <small style={{color: '#666'}}>{booking.serviceCategory}</small>
                    </td>
                    <td style={styles.td}>
                      {booking.scheduledDate}<br/>
                      <small style={{color: '#666'}}>{booking.scheduledTime}</small>
                    </td>
                    <td style={styles.td}>
                      ₹{booking.totalAmount}
                    </td>
                    <td style={styles.td}>
                      <span style={getStatusBadge(booking.status)}>
                        {booking.status}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actionButtons}>
                        <button 
                          style={{ ...styles.smallButton, backgroundColor: '#007bff', color: 'white' }}
                          onClick={() => startEdit(booking)}
                          title="Edit"
                        >
                          ✏️
                        </button>
                        
                        {/* Status change dropdown */}
                        <select 
                          style={{ ...styles.smallButton, backgroundColor: '#17a2b8', color: 'white', cursor: 'pointer' }}
                          value=""
                          onChange={(e) => {
                            if (e.target.value) {
                              updateStatus(booking.id, e.target.value)
                            }
                          }}
                        >
                          <option value="">📊 Status</option>
                          <option value="PENDING">PENDING</option>
                          <option value="CONFIRMED">CONFIRMED</option>
                          <option value="IN_PROGRESS">IN_PROGRESS</option>
                          <option value="COMPLETED">COMPLETED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                        
                        <button 
                          style={{ ...styles.smallButton, backgroundColor: '#dc3545', color: 'white' }}
                          onClick={() => deleteBooking(booking.id)}
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {/* API Reference */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>🔗 API Endpoints Reference</h2>
        <table style={{ ...styles.table, fontSize: '13px' }}>
          <thead>
            <tr>
              <th style={styles.th}>Method</th>
              <th style={styles.th}>Endpoint</th>
              <th style={styles.th}>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={styles.td}><code style={{color: '#28a745'}}>GET</code></td><td style={styles.td}>/api/bookings</td><td style={styles.td}>Get all bookings</td></tr>
            <tr><td style={styles.td}><code style={{color: '#28a745'}}>GET</code></td><td style={styles.td}>/api/bookings/{'{id}'}</td><td style={styles.td}>Get booking by ID</td></tr>
            <tr><td style={styles.td}><code style={{color: '#007bff'}}>POST</code></td><td style={styles.td}>/api/bookings</td><td style={styles.td}>Create new booking</td></tr>
            <tr><td style={styles.td}><code style={{color: '#ffc107'}}>PUT</code></td><td style={styles.td}>/api/bookings/{'{id}'}</td><td style={styles.td}>Update booking</td></tr>
            <tr><td style={styles.td}><code style={{color: '#17a2b8'}}>PATCH</code></td><td style={styles.td}>/api/bookings/{'{id}'}/status</td><td style={styles.td}>Update status</td></tr>
            <tr><td style={styles.td}><code style={{color: '#dc3545'}}>DELETE</code></td><td style={styles.td}>/api/bookings/{'{id}'}</td><td style={styles.td}>Delete booking</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
