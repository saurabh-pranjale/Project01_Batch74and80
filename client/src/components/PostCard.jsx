import { Card, Image, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-hot-toast";
import { MdDeleteOutline } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import CommentSection from "./CommentSection";

const PostCard = ({
  post,
  refreshPosts
}) => {

  const { user } = useAuth();

  const handleLike =
    async () => {
      try {

        await API.post(
          `/posts/${post._id}/like`
        );

        refreshPosts();

      } catch (error) {
        console.log(error);
      }
    };

  const handleDelete =
    async () => {

      const confirmDelete =
        window.confirm(
          "Delete this post?"
        );

      if (!confirmDelete)
        return;

      try {

        await API.delete(
          `/posts/${post._id}`
        );

        toast.success(
          "Post Deleted"
        );

        refreshPosts();

      } catch (error) {

        toast.error(
          error.response?.data
            ?.message
        );
      }
    };

  const isLiked =
    post.likes?.includes(
      user?._id
    );

  return (
    <Card className="mb-4 shadow-sm">

      <Card.Body>

        {/* Header */}

        <div className="d-flex align-items-center justify-content-between mb-3">

          <div className="d-flex align-items-center">

            <Image
              src={
                post.user
                  ?.profilePic
                  ?.url ||
                "https://via.placeholder.com/50"
              }
              roundedCircle
              width={50}
              height={50}
              className="me-2"
            />

            <div>

              <Link
                to={`/profile/${post.user._id}`}
                className="text-decoration-none"
              >
                <strong>
                  {post.user.name}
                </strong>
              </Link>

              <br />

              <small className="text-muted">
                {
                  formatDistanceToNow(
                    new Date(
                      post.createdAt
                    ),
                    {
                      addSuffix:
                        true
                    }
                  )
                }
              </small>

            </div>

          </div>

          {user?._id ===
            post.user._id && (
              <span
                variant="danger"
                size="sm"
                className="cursor-pointer"
                onClick={
                  handleDelete
                }
              >
                <MdDeleteOutline size={30} color="red" />
              </span>
            )}

        </div>

        {/* Image */}

        <Card.Img
          variant="top"
          src={post.image.url}
          className="mb-3"
          style={{
            maxHeight:
              "600px",
            objectFit:
              "cover"
          }}
        />

        {/* Caption */}

        <Card.Text>
          {post.caption}
        </Card.Text>

        {/* Like */}



        <span
          style={{ cursor: 'pointer' }}
          onClick={
            handleLike
          }
        >
          {isLiked ? <FaHeart color="red" /> : <FaRegHeart />}
            <span style={{fontWeight:'bold',margin:'0 0.4rem'}}>{post.likes?.length}</span>
            
          
        </span>

        {/* Comments */}

        <CommentSection
          postId={
            post._id
          }
        />

      </Card.Body>

    </Card>
  );
};

export default PostCard;