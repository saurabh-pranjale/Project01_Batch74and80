import { useEffect, useState } from "react";
import {
  Container,
  Card,
  Form,
  Button,
  Image,
  Spinner
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import avatar from '../../public/images.png'
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import NavbarComponent from "../components/NavbarComponent";

const EditProfile = () => {
  const navigate = useNavigate();

  const { user, getCurrentUser } = useAuth();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setBio(user.bio || "");
      setPreview(
        user?.profilePic?.url || ""
      );
    }
  }, [user]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(
      URL.createObjectURL(file)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.put(
        "/users/update",
        {
          name,
          bio
        }
      );

      if (image) {
        const formData =
          new FormData();

        formData.append(
          "profilePic",
          image
        );

        await API.put(
          "/users/profile-picture",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data"
            }
          }
        );
      }

      await getCurrentUser();

      toast.success(
        "Profile Updated"
      );

      navigate(
        `/profile/${user._id}`
      );

    } catch (error) {
      toast.error(
        error.response?.data
          ?.message ||
          "Update Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavbarComponent />

      <Container
        className="mt-4"
        style={{
          maxWidth: "600px"
        }}
      >
        <Card className="shadow">
          <Card.Body>

            <h3 className="mb-4">
              Edit Profile
            </h3>

            <Form
              onSubmit={
                handleSubmit
              }
            >
              <div className="text-center mb-4">
                <Image
                  src={
                    preview ||
                    avatar
                  }
                  roundedCircle
                  width={150}
                  height={150}
                />

                <Form.Control
                  type="file"
                  className="mt-3"
                  accept="image/*"
                  onChange={
                    handleImageChange
                  }
                />
              </div>

              <Form.Group className="mb-3">
                <Form.Label>
                  Name
                </Form.Label>

                <Form.Control
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>
                  Bio
                </Form.Label>

                <Form.Control
                  as="textarea"
                  rows={3}
                  value={bio}
                  onChange={(e) =>
                    setBio(
                      e.target.value
                    )
                  }
                />
              </Form.Group>

              <Button
                type="submit"
                className="w-100"
                disabled={loading}
              >
                {loading
                  ? (
                    <>
                      <Spinner
                        size="sm"
                        animation="border"
                        className="me-2"
                      />
                      Updating...
                    </>
                  )
                  : "Save Changes"}
              </Button>

            </Form>

          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default EditProfile;