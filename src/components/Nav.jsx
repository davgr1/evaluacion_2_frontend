import {Link} from 'react-router';

const Nav = () => {
    return (
        <nav className='bg-[#8db9e8 shadow-sm'>
            <div className='px8 h-14 flex justify-netween items-center'>
                <div className='text-2xl font-medium text-black'>
                    Instituto ITR
                </div>
                <ul className='flex gap-8 text-sm text-black'>
                    <li>
                         <Link to='/home' className='hover:text-gray-700'>
                          Home
                        </Link>
                    </li>
                    <li>
                        <Link to='/tareas' className='hover:text-grap-700'>
                            Tareas
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Nav;