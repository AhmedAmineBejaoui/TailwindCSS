

import PropTypes from 'prop-types';

export default function FeatureBox({title, icon, desc}) {   
  return (
    <div className="text-white element-center flex-col text-center" >
      <img src={`src/assets/images/${icon}`} alt={title} className="w-[80px] h-[80px] object-contain "/>
      <h4 className='text-xl font-semibold my-[15px]'>{title}</h4>
      <p className='font-normal text-sm'>
       {desc}
      </p>
    </div>
  )
}

FeatureBox.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
};
