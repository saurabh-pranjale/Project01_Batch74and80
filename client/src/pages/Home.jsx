import { useEffect, useState } from "react";
import { Container, Spinner } from "react-bootstrap";

import API from "../api/axios";

import NavbarComponent from "../components/NavbarComponent";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");

      setPosts(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <>
      <NavbarComponent />

      <Container
        className="mt-4"
        style={{ maxWidth: "700px" }}
      >
        <CreatePost refreshPosts={fetchPosts} />

        {loading ? (
          <div className="text-center mt-5">
            <Spinner animation="border" />
          </div>
        ) : posts.length === 0 ? (
          <h5 className="text-center mt-5">
            No Posts Yet
          </h5>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              refreshPosts={fetchPosts}
            />
          ))
        )}
      </Container>
    </>
  );
};

export default Home;