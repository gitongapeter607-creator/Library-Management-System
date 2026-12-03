
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { readingList } = useReadingList();

  return (
    <nav>
      <Link to="/">Home</Link>{' | '}
      <Link to="/login">Login</Link>{' | '}
      <Link to="/register">Register</Link>{' | '}
      <Link to="/booking">Book a Space</Link>{' | '}
      <span>Reading List: {readingList.length}</span>
    </nav>
  );
}

export default Navbar;
