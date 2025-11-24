import React, { useEffect, useState } from "react";
import PostCard from "../../component/PostCard";
import { motion } from "framer-motion";
import {
  getAllPost,
  getPostWithAllBids,
  deletePost,
} from "../../services/adminService";

const AllPosts = () => {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllPost();
        console.log("Fetched posts:", response.data.posts);
        setPosts(response.data.posts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };
    fetchData();
  }, []);

  const handlePostClick = async (post) => {
    // Fetch post details with bids
    try {
      const response = await getPostWithAllBids(post._id);
      console.log("Fetched post with bids:", response.data);
      setSelectedPost(response.data);
    } catch (error) {
      console.error("Error fetching post with bids:", error);
    }

    setIsModalOpen(true);
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await deletePost(selectedPost._id);
      console.log("Post deleted successfully:", response.data);
      setPosts(posts.filter((post) => post._id !== selectedPost._id));
      setShowDeleteConfirm(false);
      setIsModalOpen(false);
      setSelectedPost(null);
    } catch (error) {
      console.error("Error deleting post:", error);
      // Optionally show an error message
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="container px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {posts.map((post) => (
          <motion.div
            key={post._id}
            whileHover={{ scale: 1.03 }}
            onClick={() => handlePostClick(post)}
            className="cursor-pointer"
          >
            <PostCard post={post} />
          </motion.div>
        ))}
      </div>

      {/* Post Details Modal */}
      {isModalOpen && selectedPost && (
        <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b p-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {selectedPost.brand} {selectedPost.model} Details
              </h2>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-50 transition-colors"
                  title="Delete Post"
                >
                  <i className="ri-delete-bin-line text-xl"></i>
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
                  title="Close"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 max-w-md w-full">
                  <h3 className="text-lg font-bold mb-4">Confirm Deletion</h3>
                  <p className="mb-6">
                    Are you sure you want to delete this post? This action
                    cannot be undone.
                  </p>
                  <div className="flex justify-end space-x-4">
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                      disabled={isDeleting}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDelete}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center min-w-[90px]"
                      disabled={isDeleting}
                    >
                      {isDeleting ? (
                        <span>
                          <svg
                            className="animate-spin inline-block w-4 h-4 mr-2 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Deleting...
                        </span>
                      ) : (
                        "Delete"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              {/* Post Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <img
                    src={selectedPost.image}
                    alt={`${selectedPost.brand} ${selectedPost.model}`}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold">
                      {selectedPost.name}
                    </h3>
                    <p className="text-gray-600">
                      {selectedPost.brand} {selectedPost.model}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Type</p>
                      <p className="font-medium">{selectedPost.carType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Variant</p>
                      <p className="font-medium capitalize">
                        {selectedPost.variant}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Fuel Type</p>
                      <p className="font-medium">{selectedPost.fuelType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Transmission</p>
                      <p className="font-medium">{selectedPost.transmission}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Budget</p>
                    <p className="text-lg font-bold">
                      ₹{selectedPost.budget?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bidding Table */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Bidding History</h3>
                {selectedPost.bid?.length > 0 ? (
                  <div className="border rounded-lg overflow-hidden">
                    <div className="overflow-y-auto max-h-64">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              User
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Amount
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Date
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {selectedPost.bid
                            .sort(
                              (a, b) => new Date(b.bidAt) - new Date(a.bidAt)
                            )
                            .map((bid) => (
                              <tr key={bid._id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                      {bid.user?.fullName?.charAt(0) || "U"}
                                    </div>
                                    <div className="ml-4">
                                      <div className="text-sm font-medium text-gray-900">
                                        {bid.user?.fullName || "Unknown User"}
                                      </div>
                                      <div className="text-sm text-gray-500">
                                        {bid.user?.email || ""}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">
                                  ₹{bid.amount?.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {formatDate(bid.bidAt)}
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No bids placed yet
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t p-4 flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AllPosts;
