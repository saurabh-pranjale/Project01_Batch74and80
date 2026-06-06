import { useEffect, useState } from "react";
import {
  Form,
  Button,
  ListGroup,
  Image
} from "react-bootstrap";
import { toast } from "react-hot-toast";

import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const CommentSection = ({
  postId
}) => {

  const { user } = useAuth();

  const [comments, setComments] =
    useState([]);

  const [text, setText] =
    useState("");

  const fetchComments =
    async () => {
      try {

        const res =
          await API.get(
            `/comments/${postId}`
          );

        setComments(
          res.data
        );

      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const handleComment =
    async (e) => {

      e.preventDefault();

      if (!text.trim())
        return;

      try {

        await API.post(
          `/comments/${postId}`,
          {
            text
          }
        );

        setText("");

        fetchComments();

      } catch (error) {

        toast.error(
          error.response?.data
            ?.message ||
            "Failed to add comment"
        );
      }
    };

  const handleDelete =
    async (id) => {

      try {

        await API.delete(
          `/comments/${id}`
        );

        toast.success(
          "Comment Deleted"
        );

        fetchComments();

      } catch (error) {

        toast.error(
          error.response?.data
            ?.message
        );
      }
    };

  return (
    <div className="mt-3">

      <h6>
        Comments (
        {comments.length}
        )
      </h6>

      <Form
        onSubmit={
          handleComment
        }
        className="mb-3"
      >
        <div className="d-flex gap-2">

          <Form.Control
            type="text"
            placeholder="Write a comment..."
            value={text}
            onChange={(e) =>
              setText(
                e.target.value
              )
            }
          />

          <Button
            type="submit"
            variant="outline-primary"
          >
            Post
          </Button>

        </div>
      </Form>

      <ListGroup>

        {comments.map(
          (comment) => (
            <ListGroup.Item
              key={
                comment._id
              }
            >
              <div className="d-flex justify-content-between">

                <div className="d-flex">

                  <Image
                    src={
                      comment
                        ?.user
                        ?.profilePic
                        ?.url ||
                      "https://via.placeholder.com/40"
                    }
                    roundedCircle
                    width={40}
                    height={40}
                    className="me-2"
                  />

                  <div>

                    <strong>
                      {
                        comment
                          ?.user
                          ?.name
                      }
                    </strong>

                    <br />

                    {
                      comment.text
                    }

                  </div>

                </div>

                {user?._id ===
                  comment.user
                    ?._id && (
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() =>
                      handleDelete(
                        comment._id
                      )
                    }
                  >
                    Delete
                  </Button>
                )}

              </div>
            </ListGroup.Item>
          )
        )}

      </ListGroup>

    </div>
  );
};

export default CommentSection;