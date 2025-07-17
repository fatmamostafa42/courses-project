import React from 'react'

const Header = ({title}) => {
  return (
    <h1 className="text-2xl xl:text-3xl font-bold">
     {title}
    </h1>
  );
}

export default Header;