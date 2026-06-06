import {
  Navbar,
  Container,
  Nav,
  NavDropdown,
  Image,
  Button
} from "react-bootstrap";

import avatar from '../../public/images.png'

import {
  Link,
  useNavigate
} from "react-router-dom";

import { toast } from "react-hot-toast";

import API from "../api/axios";
import { MdOutlineDarkMode } from "react-icons/md";
import { MdOutlineLightMode } from "react-icons/md";
import logo from '../../public/logo.png'
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const NavbarComponent = () => {
  const navigate = useNavigate();

  const { user, setUser } =
    useAuth();

  const {
    theme,
    toggleTheme
  } = useTheme();

  const handleLogout =
    async () => {
      try {

        await API.post(
          "/auth/logout"
        );

        setUser(null);

        toast.success(
          "Logged Out"
        );

        navigate(
          "/login"
        );

      } catch (error) {
        console.log(error);
      }
    };

  return (
    <Navbar
      className="shadow-lg"
      variant="dark"
      expand="lg"
    >
      <Container>

        <Navbar.Brand
          as={Link}
          to="/"
        >
          <img style={{ height: '50px' }} src={logo} alt="log" />
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>

          <Nav className="me-auto">

            <Nav.Link
              as={Link}
              to="/"
            >
              Home
            </Nav.Link>

          </Nav>

          <span
            variant="light"
            size="sm"
            className="me-3"
            onClick={
              toggleTheme
            }
          >
            {theme ===
              "light"
              ? < MdOutlineDarkMode size={35} />
              : < MdOutlineLightMode size={35} />}
          </span>

          {user && (
            <Nav>

              <NavDropdown
                title={
                  <span style={{ color: 'orange', fontWeight: 'bolder' }}>

                    <Image
                      src={
                        user
                          ?.profilePic
                          ?.url ||
                        avatar
                      }
                      roundedCircle
                      width={35}
                      height={35}
                      className="me-2"
                    />

                    {user.name}

                  </span>
                }
                id="user-menu"
              >

                <NavDropdown.Item
                  as={Link}
                  to={`/profile/${user._id}`}


                >
                  Profile
                </NavDropdown.Item>

                <NavDropdown.Item
                  as={Link}
                  to="/edit-profile"
                >
                  Edit Profile
                </NavDropdown.Item>

                <NavDropdown.Divider />

                <NavDropdown.Item
                  onClick={
                    handleLogout
                  }
                >
                  Logout
                </NavDropdown.Item>

              </NavDropdown>

            </Nav>
          )}

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
};

export default NavbarComponent;