import PropTypes from 'prop-types';

function TestimonialsBox({ name, image, description, position }) {
    return (
        <div className="text-white bg-[#21293c] rounded-[5px] p-[30px] pb-[30px] shadow-[8px_8px_1px_8px_#1c202c]">
            <p className="font-normal text-sm tracking-[0.8px] mb-[30px]">{description}</p>
            <div className='flex items-center gap-[15px]'>
                <img src={`/src/assets/images/${image}`} alt="profile" className='w-[50px] h-[50px] rounded-full object-contain' />
                <div>
                    <strong className='block mb-[5px]'>{name}</strong>
                    <p className='font-normal text-sm'>{position}</p>
                </div>
            </div>
        </div>
    );
}

TestimonialsBox.propTypes = {
    name: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    position: PropTypes.string.isRequired,
};

export default TestimonialsBox;
