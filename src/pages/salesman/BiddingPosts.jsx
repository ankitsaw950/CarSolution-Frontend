
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import BidPostCard from "../../component/BidPostCard";
import { getSalesmanPost, placeBid, updateBid } from "../../services/salesmanService";
import { useNavigate } from "react-router-dom";

const BiddingPosts = () => {
  const [showBidModal, setShowBidModal] = useState(false);
  const [currentPostId, setCurrentPostId] = useState(null);
  const [bidAmount, setBidAmount] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [samplePost, setSamplePost] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getSalesmanPost();
        console.log("Response from getSalesmanPost:", response.data.posts);  
        setSamplePost(response.data.posts);
      } catch (error) {
        if (error.response && error.response.status === 401) {
          navigate("/login");
        } else {
          setError("Failed to fetch posts");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  const handlePlaceBid = (postId) => {
    setCurrentPostId(postId);
    setIsUpdating(false);
    setBidAmount("");
    setShowBidModal(true);
  };

  const handleUpdateBid = (postId) => {
    setCurrentPostId(postId);
    setIsUpdating(true);
    setBidAmount("");
    setShowBidModal(true);
  };

  const handleSubmitBid = async () => {
    if (!bidAmount || isNaN(bidAmount) || parseFloat(bidAmount) <= 0) {
      alert("Please enter a valid bid amount");
      return;
    }

    try {
      setLoading(true);
      const amount = parseFloat(bidAmount);
      
      if (isUpdating) {
        console.log(currentPostId, amount);
       const response = await updateBid(currentPostId, amount);
       console.log("Response after updateBid:", response);
        // alert("Bid updated successfully!");
      } else {
        const response = await placeBid(currentPostId, amount);
        console.log("Response after placeBid:", response);
        alert("Bid placed successfully!");
      }

      setShowBidModal(false);
      // Refresh posts after successful bid
      const response = await getSalesmanPost();
      setSamplePost(response.data.posts);
    } catch (error) {
      console.error("Bid error:", error);
      alert(error.response?.data?.message || "Failed to process bid");
    } finally {
      setLoading(false);
    }
  };

  const currentPost = samplePost.find((post) => post._id === currentPostId);

  if (loading && samplePost.length === 0) {
    return <div className="container mx-auto px-4 py-8">Loading posts...</div>;
  }

  if (error) {
    return <div className="container mx-auto px-4 py-8 text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Available Cars for Bidding
      </h1>

      <div className="flex flex-row p-4 flex-wrap grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {samplePost.map((post) => (
          <BidPostCard
            key={post._id}
            post={post}
            onPlaceBid={() => handlePlaceBid(post._id)}
            onUpdateBid={() => handleUpdateBid(post._id)}
          />
        ))}
      </div>

      {/* Bid Modal */}
      {showBidModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden"
          >
            <div className="bg-gradient-to-r from-lime-600 to-blue-600 p-5">
              <h3 className="text-xl font-bold text-white">
                {isUpdating ? "Update Your Bid" : "Place New Bid"}
              </h3>
              {currentPost && (
                <p className="text-blue-100 text-sm mt-1">
                  {currentPost.brand} {currentPost.model}
                </p>
              )}
            </div>

            <div className="p-6">
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bid Amount (₹)
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500">₹</span>
                  </div>
                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="block w-full pl-8 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 border-t pt-4">
                <button
                  onClick={() => setShowBidModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitBid}
                  disabled={loading}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-colors duration-200 shadow-md disabled:opacity-50"
                >
                  {loading ? "Processing..." : isUpdating ? "Update Bid" : "Submit Bid"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default BiddingPosts;