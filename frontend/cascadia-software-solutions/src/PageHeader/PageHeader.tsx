import React from 'react';
import './PageHeader.css';

interface PageHeaderProps {
  title : string;
}

const PageHeader : React.FC<PageHeaderProps> = ({title}) => {
  return (
    <div className='container'>
      <h1>{title}</h1>
    </div>
  );
};

export default PageHeader;
