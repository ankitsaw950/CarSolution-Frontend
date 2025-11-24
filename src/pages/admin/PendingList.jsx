// import React, { useEffect, useState } from 'react'
// import PendingCard from '../../component/PendingCard'
// import { getPendingApprovals } from '../../services/adminService'

// const PendingList = () => {

//   const [pendingdata , setPendingData] = useState([]);


//   useEffect(async ()=>{
//     const response = await getPendingApprovals();
//     console.log(response.data.pendingSalespersons)

//     setPendingData(response.data.pendingSalespersons)


//   },[])



//   return (
//      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//       {pendingdata.map(salesman => (
//         <PendingCard key={salesman._id} salesman={salesman} />
//       ))}
//     </div>
//   )
// }

// export default PendingList






import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import PendingCard from '../../component/PendingCard'
import { getPendingApprovals, approveSalesperson, rejectSalesperson } from '../../services/adminService'

const PendingList = () => {
  const [pendingdata, setPendingData] = useState([])
  const [selectedSalesman, setSelectedSalesman] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [actionLoading, setActionLoading] = useState({ approve: false, reject: false })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getPendingApprovals()
        setPendingData(response.data.pendingSalespersons)
      } catch (error) {
        console.error("Error fetching pending approvals:", error)
      }
    }
    fetchData()
  }, [])

  const handleCardClick = (salesman) => {
    setSelectedSalesman(salesman)
    setIsModalOpen(true)
  }

  const handleApprove = async () => {
    try {
      setActionLoading({ ...actionLoading, approve: true })
      await approveSalesperson(selectedSalesman._id)
      setPendingData(pendingdata.filter(item => item._id !== selectedSalesman._id))
      setIsModalOpen(false)
      // Optional: Show success message
    } catch (error) {
      console.error("Error approving salesman:", error)
      // Optional: Show error message
    } finally {
      setActionLoading({ ...actionLoading, approve: false })
    }
  }

  const handleReject = async () => {
    try {
      setActionLoading({ ...actionLoading, reject: true })
      const response  = await rejectSalesperson(selectedSalesman._id)
      console.log("Response after rejection :",response)
      setPendingData(pendingdata.filter(item => item._id !== selectedSalesman._id))
      setIsModalOpen(false)
      // Optional: Show success message
    } catch (error) {
      console.error("Error rejecting salesman:", error)
      // Optional: Show error message
    } finally {
      setActionLoading({ ...actionLoading, reject: false })
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const options = { year: 'numeric', month: 'short', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {pendingdata.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-xl">No pending approvals</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pendingdata.map(salesman => (
            <div key={salesman._id} onClick={() => handleCardClick(salesman)} className="cursor-pointer">
              <PendingCard salesman={salesman} />
            </div>
          ))}
        </div>
      )}

      {/* Salesman Details Modal */}
      {isModalOpen && selectedSalesman && (
        <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-center border-b pb-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Salesman Details</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700 text-xl"
                >
                  ✕
                </button>
              </div>

              {/* Content */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Column - Profile */}
                <div className="col-span-1 flex flex-col items-center">
                  {selectedSalesman.avatar ? (
                    <img
                      src={selectedSalesman.avatar}
                      alt={selectedSalesman.fullName}
                      className="w-32 h-32 rounded-full object-cover border-4 border-blue-100 mb-4"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-blue-100 flex items-center justify-center text-4xl font-bold text-blue-600 border-4 border-blue-50 mb-4">
                      {selectedSalesman.fullName?.charAt(0) || 'S'}
                    </div>
                  )}
                  
                  <h3 className="text-xl font-bold text-gray-800">{selectedSalesman.fullName}</h3>
                  <p className="text-blue-600">{selectedSalesman.email}</p>
                  
                  <div className="mt-4 w-full">
                    <h4 className="font-medium text-gray-700 mb-2">Brands</h4>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {selectedSalesman.brandName?.length > 0 ? (
                        selectedSalesman.brandName.map((brand, i) => (
                          <span key={i} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                            {brand}
                          </span>
                        ))
                      ) : (
                        <span className="text-gray-500 text-sm">No brands assigned</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column - Details */}
                <div className="col-span-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-700 mb-3">Personal Information</h4>
                      <div className="space-y-2">
                        <p><span className="text-gray-600">Gender:</span> {selectedSalesman.gender || 'N/A'}</p>
                        <p><span className="text-gray-600">DOB:</span> {formatDate(selectedSalesman.dob)}</p>
                        <p><span className="text-gray-600">Phone:</span> {selectedSalesman.phone || 'N/A'}</p>
                        <p><span className="text-gray-600">Aadhar:</span> {selectedSalesman.addharNumber || 'N/A'}</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-700 mb-3">Address</h4>
                      {selectedSalesman.address?.length > 0 ? (
                        selectedSalesman.address.map((addr, i) => (
                          <div key={i} className="space-y-1">
                            <p>{addr.street}</p>
                            <p>{addr.city}, {addr.state}</p>
                            <p>{addr.country} - {addr.pincode}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500">No address provided</p>
                      )}
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg col-span-2">
                      <h4 className="font-medium text-gray-700 mb-3">Documents</h4>
                      <div className="flex flex-wrap gap-6">
                        {selectedSalesman.addharPic && (
                          <div>
                            <p className="text-sm text-gray-600 mb-2">Aadhar Card</p>
                            <img 
                              src={selectedSalesman.addharPic} 
                              alt="Aadhar Card" 
                              className="h-40 border rounded-lg bg-gray-100 p-1"
                            />
                          </div>
                        )}
                        {selectedSalesman.employeeIdPic && (
                          <div>
                            <p className="text-sm text-gray-600 mb-2">Employee ID</p>
                            <img 
                              src={selectedSalesman.employeeIdPic} 
                              alt="Employee ID" 
                              className="h-40 border rounded-lg bg-gray-100 p-1"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex justify-center space-x-4">
                <button
                  onClick={handleReject}
                  disabled={actionLoading.reject || actionLoading.approve}
                  className={`px-6 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors ${actionLoading.reject ? 'opacity-70' : ''}`}
                >
                  {actionLoading.reject ? 'Processing...' : 'Reject'}
                </button>
                <button
                  onClick={handleApprove}
                  disabled={actionLoading.approve || actionLoading.reject}
                  className={`px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors ${actionLoading.approve ? 'opacity-70' : ''}`}
                >
                  {actionLoading.approve ? 'Processing...' : 'Approve'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default PendingList