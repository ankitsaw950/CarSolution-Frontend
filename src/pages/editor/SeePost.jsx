import React, { useEffect ,useState} from "react";
import EditorPostCard from "../../component/EditorPostCard";
import { getPosts } from "../../services/editorService";


const SeePost =  () => {
  const [response, setResponse] =useState([]);

  useEffect(() => {
    const fetchData = async () => {
      console.log("hii")
      const res = await getPosts();
      console.log(res)
      
      setResponse(res.data);
    };
    fetchData();
  }, []);

  return (
    <div className="flex flex-row gap-4 p-4 flex-wrap justify-center">
      {response.length > 0 ? (
        response.map((post) => (
          <EditorPostCard key={post._id} post={post} />
        ))
      ) : (
        <p className="text-center text-gray-500 text-sm mt-4">No posts available.</p>
      )}
    </div>
  );
};

export default SeePost;
