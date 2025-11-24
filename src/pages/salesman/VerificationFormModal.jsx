const VerificationFormModal = () => {
  const submithandler = (e) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  return (
    <div className="fixed inset-0 z-250 flex items-center justify-center bg-transparent w-screen  bg-opacity-40 backdrop-blur">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">Complete Your Verification</h2>
        <form onSubmit={submithandler}>
          <input
            type="text"
            placeholder="Name"
            className="mb-4 w-full p-2 border rounded"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded w-full"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerificationFormModal;