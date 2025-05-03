import React from 'react'
import { Link } from 'react-router-dom';

const Links = ({to,link}) => {
  return (
    <Link
      to={to}
      className="font-medium text-primary-600 hover:underline dark:text-primary-500"
    >
     {link}
    </Link>
  );
}

export default Links