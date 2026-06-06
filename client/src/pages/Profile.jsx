import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Image, Button, Spinner } from "react-bootstrap";
import { useParams, Link } from "react-router-dom";
import avatar from '../../public/images.png'

import API from "../api/axios";
import NavbarComponent from "../components/NavbarComponent";

const Profile = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const userRes = await API.get(`/users/${id}`);

      const postRes = await API.get("/posts");

      setUser(userRes.data);

      const userPosts = postRes.data.filter(
        (post) => post.user._id === id
      );

      setPosts(userPosts);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <>
      <NavbarComponent />

      <Container className="mt-4">

        <Card className="shadow-sm mb-4">
          <Card.Body>

            <Row className="align-items-center">

              <Col md={3} className="text-center">

                <Image
                  src={
                    user?.profilePic?.url ||
                    avatar
                  }
                  roundedCircle
                  width={150}
                  height={150}
                />

              </Col>

              <Col md={9}>

                <h2>{user.name}</h2>

                <p>{user.email}</p>

                <p>{user.bio}</p>

                <h6>
                  Posts: {posts.length}
                </h6>

                <Link to="/edit-profile">
                  <Button>
                    Edit Profile
                  </Button>
                </Link>

              </Col>

            </Row>

          </Card.Body>
        </Card>

        <h4 className="mb-3">
          Posts
        </h4>

        <Row>

          {posts.length === 0 ? (
            <h5>No Posts Yet</h5>
          ) : (
            posts.map((post) => (
              <Col
                md={4}
                key={post._id}
                className="mb-4"
              >
                <Card>

                  <Card.Img
                    variant="top"
                    src={post.image.url}
                    style={{
                      height: "250px",
                      objectFit: "cover"
                    }}
                  />

                  <Card.Body>

                    <Card.Text>
                      {post.caption}
                    </Card.Text>

                    <small>
                      ❤️ {post.likes.length}
                    </small>

                  </Card.Body>

                </Card>
              </Col>
            ))
          )}

        </Row>

      </Container>
    </>
  );
};

export default Profile;