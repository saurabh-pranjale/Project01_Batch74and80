import { useState } from "react";
import {
  Card,
  Form,
  Button,
  Image
} from "react-bootstrap";
import { toast } from "react-hot-toast";

import API from "../api/axios";

const CreatePost = ({
  refreshPosts
}) => {

  const [caption, setCaption] =
    useState("");

  const [image, setImage] =
    useState(null);

  const [preview, setPreview] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleImageChange = (
    e
  ) => {

    const file =
      e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(
      URL.createObjectURL(file)
    );
  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      if (!image) {
        return toast.error(
          "Please select an image"
        );
      }

      try {

        setLoading(true);

        const formData =
          new FormData();

        formData.append(
          "image",
          image
        );

        formData.append(
          "caption",
          caption
        );

        await API.post(
          "/posts",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data"
            }
          }
        );

        toast.success(
          "Post Created"
        );

        setCaption("");
        setImage(null);
        setPreview("");

        refreshPosts();

      } catch (error) {

        toast.error(
          error.response?.data
            ?.message ||
            "Failed to create post"
        );

      } finally {

        setLoading(false);
      }
    };

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>

        <h5 className="mb-3">
          Create Post
        </h5>

        <Form
          onSubmit={
            handleSubmit
          }
        >

          <Form.Group className="mb-3">

            <Form.Control
              as="textarea"
              rows={3}
              placeholder="What's on your mind?"
              value={caption}
              onChange={(e) =>
                setCaption(
                  e.target.value
                )
              }
            />

          </Form.Group>

          <Form.Group className="mb-3">

            <Form.Control
              type="file"
              accept="image/*"
              onChange={
                handleImageChange
              }
            />

          </Form.Group>

          {preview && (
            <div className="text-center mb-3">

              <Image
                src={preview}
                fluid
                rounded
                style={{
                  maxHeight:
                    "400px"
                }}
              />

            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-100"
          >
            {loading
              ? "Posting..."
              : "Create Post"}
          </Button>

        </Form>

      </Card.Body>
    </Card>
  );
};

export default CreatePost;