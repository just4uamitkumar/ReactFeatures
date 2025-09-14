
import { Link } from 'react-router'

const Nav: React.FC = () => {

  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/jyotirlinga">
              Jyotirlinga
            </Link>
          </li>
          <li>
            <Link to="/products">
              Products
            </Link>
          </li>
          <li>
            <Link to="/gallery">
              Gallery
            </Link>
          </li>
          <li>
            <Link to="/devotee">
              Devotee
            </Link>
          </li>
          <li>
            <Link to="/code">
              Code
            </Link>
          </li>
          <li>
            <Link to="/develop">
              Develop
            </Link>
          </li>
          <li>
            <Link to="/todoList">
              To Do List
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Nav;
